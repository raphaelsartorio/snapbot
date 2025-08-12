<?php
namespace App\Http\Controllers;

use App\Models\Device;
use Illuminate\Http\Request;

class DeviceController extends Controller
{

    public function index(Request $request)
    {
        $devices = Device::paginate(10);
        return response()->json($devices);
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'location' => 'required|string',
            'purchase_date' => 'required|date',
            'in_use' => 'boolean',
            'user_id' => 'required|exists:users,id',
        ]);
        $device = Device::create($validated);
        return response()->json($device, 201);
    }


    public function update(Request $request, $id)
    {
        $device = Device::findOrFail($id);
        $validated = $request->validate([
            'name' => 'string',
            'location' => 'string',
            'purchase_date' => 'date',
            'in_use' => 'boolean',
            'user_id' => 'exists:users,id',
        ]);
        $device->update($validated);
        return response()->json($device);
    }


    public function destroy($id)
    {
        $device = Device::findOrFail($id);
        $device->delete();
        return response()->json(['message' => 'Dispositivo excluído com sucesso.']);
    }


    public function patchUse(Request $request, $id)
    {
        $device = Device::findOrFail($id);
        $device->in_use = !$device->in_use;
        $device->save();
        return response()->json($device);
    }
}
